import dotenv from 'dotenv';

dotenv.config({
  path: `./config/${process.env.ENV || 'dev'}.env`
});
