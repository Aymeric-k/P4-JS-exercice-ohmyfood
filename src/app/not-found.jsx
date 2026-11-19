import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCompass } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'

export default function NotFound() {
  return (
    <section className='notFound'>
      <span className='notFoundIcon'>
        <FontAwesomeIcon icon={faCompass} />
      </span>
      <p className='notFoundCode'>404</p>
      <h1 className='notFoundTitle'>Oups, cette page n'existe pas</h1>
      <p className='notFoundText'>
        La page que vous cherchez a peut-être changé d'adresse, ou n'a jamais existé.
      </p>

      <Link href={'/'} className='notFoundLink'>
        Retour à l'accueil
      </Link>
    </section>
  )
}
