import { restaurants } from '@/data/restaurants.json'

export default async function RestoPage({ params }) {
  const slugResto = (await params).slug

  const restaurant = restaurants.find((resto) => resto.slug === slugResto)

  return (
    <>
      <h1>Hellow </h1>
    </>
  )
}
