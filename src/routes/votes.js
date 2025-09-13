import express from 'express';
import { castVote, getVotesByPoll } from '../controllers/voteController.js';

const router = express.Router();

router.post('/', castVote);
router.get('/poll/:pollId', getVotesByPoll);

export default router;
