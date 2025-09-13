import prisma from '../utils/database.js';

const castVote = async (req, res) => {
  try {
    const { userId, pollOptionId } = req.body;
    const io = req.app.get('io');

    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_pollOptionId: {
          userId,
          pollOptionId
        }
      }
    });

    if (existingVote) {
      return res.status(400).json({ error: 'User has already voted for this option' });
    }

    const pollOption = await prisma.pollOption.findUnique({
      where: { id: pollOptionId },
      include: { poll: true }
    });

    if (!pollOption) {
      return res.status(404).json({ error: 'Poll option not found' });
    }

    const vote = await prisma.vote.create({
      data: {
        userId,
        pollOptionId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        pollOption: {
          include: {
            poll: true
          }
        }
      }
    });

    const updatedPoll = await prisma.poll.findUnique({
      where: { id: pollOption.pollId },
      include: {
        options: {
          include: {
            _count: {
              select: { votes: true }
            }
          }
        }
      }
    });

    io.to(`poll_${pollOption.pollId}`).emit('pollUpdate', {
      pollId: pollOption.pollId,
      results: updatedPoll.options.map(option => ({
        id: option.id,
        text: option.text,
        voteCount: option._count.votes
      }))
    });

    res.status(201).json(vote);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getVotesByPoll = async (req, res) => {
  try {
    const { pollId } = req.params;

    const votes = await prisma.vote.findMany({
      where: {
        pollOption: {
          pollId: parseInt(pollId)
        }
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        pollOption: {
          select: {
            id: true,
            text: true
          }
        }
      }
    });

    res.json(votes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { castVote, getVotesByPoll };
