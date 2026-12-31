import MenuItem from '@/components/MenuItem/MenuItem'
import RestaurantHeader from '@/components/RestaurantHeader/RestaurantHeader'
import { restaurants } from '@/data/restaurants.json'
import Image from 'next/image'
import { notFound } from 'next/navigation'
export default async function RestoPage({ params }) {
  const slugResto = (await params).slug
  const restaurant = restaurants.find((resto) => resto.slug === slugResto)
  if (!restaurant) {
    notFound()
  }
  const restaurantMenu = Object.entries(restaurant.menu)

  return (
    <>
      <div className='heroImage'>
        <Image
          src={restaurant.image}
          fill={true}
          className='image'
          alt={restaurant.name}
          sizes='100vw'
          loading='eager'
        />
      </div>

      <div className='mainWrapper'>
        <div className='contentWrapper'>
          <RestaurantHeader name={restaurant.name} />

          <div className='menu'>
            {restaurantMenu.map(([nomEtape, plats]) => (
              <section key={nomEtape}>
                <h3 className='sectionTitle'>{nomEtape}</h3>

                {plats.map((plat, index) => (
                  <MenuItem key={plat.nom} item={plat} index={index} />
                ))}
              </section>
            ))}
          </div>

          <button className='orderButton'>Commander</button>
        </div>
      </div>
    </>
  )
}
