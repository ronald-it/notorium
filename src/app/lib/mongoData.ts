import { MongoClient } from 'mongodb';

const uri = process.env.CONNECTION_STRING!;

export async function fetchMongoData() {
  const client = new MongoClient(uri);

  try {
    client.connect();
    const database = client.db('sample_mflix');
    const movies = database.collection('movies');
    const query = { title: 'Back to the Future' };
    const movie = await movies.findOne(query);
    console.log(movie);
    return movie
  } finally {
    client.close();
  }
}
