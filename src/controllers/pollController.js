import prisma from '../utils/database.js';

const createPoll = async (req, res) => {
  try {
    const { question, options, creatorId } = req.body;

    const poll = await prisma.poll.create({
      data: {
        question,
        creatorId,
        options: {
          create: options.map(option => ({ text: option }))
        }
      },
      include: {
        options: true,
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.status(201).json(poll);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPolls = async (req, res) => {
  try {
    const polls = await prisma.poll.findMany({
      include: {
        options: {
          include: {
            _count: {
              select: { votes: true }
            }
          }
        },
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.json(polls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPollById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const poll = await prisma.poll.findUnique({
      where: { id: parseInt(id) },
      include: {
        options: {
          include: {
            _count: {
              select: { votes: true }
            }
          }
        },
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    if (!poll) {
      return res.status(404).json({ error: 'Poll not found' });
    }

    res.json(poll);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { createPoll, getPolls, getPollById };
