import { fetchMongoData } from '@/app/lib/mongoData';

export default async function Auth() {
  const result = await fetchMongoData();

  console.log(result)

  return <div>Auth</div>;
}
