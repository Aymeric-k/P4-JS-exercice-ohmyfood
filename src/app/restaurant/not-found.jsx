import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUtensils } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'

export default function RestaurantNotFound() {
  return (
    <section className='notFound'>
      <span className='notFoundIcon'>
        <FontAwesomeIcon icon={faUtensils} />
      </span>
      <p className='notFoundCode'>404</p>
      <h1 className='notFoundTitle'>Ce restaurant n'est pas au menu</h1>
      <p className='notFoundText'>
        Nous n'avons trouvé aucun restaurant à cette adresse. Il a peut-être fermé ses portes, ou
        l'URL contient une petite faute de frappe.
      </p>

      <Link href={'/'} className='notFoundLink'>
        Retour à l'accueil
      </Link>
    </section>
  )
}
