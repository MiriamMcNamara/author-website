import styles from './About.module.css'
import { WaveDivider } from './Water'

export default function About() {
  return (
    <>
    <WaveDivider back="#1d5a85" front="#e3f0f7" seed={1} flip background="var(--abyss)" />
    <section className={styles.section} id="about">
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.photoCol} reveal`}>
            <img src="/headshot.jpg" alt="Miriam McNamara" className={styles.photo} />
          </div>

          <div className={styles.textCol}>
            <h2 className={`section-heading ${styles.heading} reveal`}>Miriam McNamara</h2>

            <div className={`${styles.bio} reveal`}>
              <p>
                Born in Ireland and raised in the American South, I now call Minneapolis
                home. I'm a queer YA and romantasy author with an MFA in Writing from
                Vermont College of Fine Arts, where my debut novel{' '}
                <a href="#books" className={styles.bookLink}><em>The Unbinding of Mary Reade</em></a> won the Norma Fox Mazer Award for
                a YA work-in-progress.
              </p>
              <p>
                That book went on to win the Gold Medal for Young Adult Fiction from the
                Independent Publisher Book Awards. My second novel,{' '}
                <a href="#books" className={styles.bookLink}><em>An Impossible Distance to Fall</em></a>, took the Bronze.
              </p>
              <p>
                I've taken a few detours along the way, but stories have a way of pulling
                you back. I'm currently at work on an epic romantasy series set in a
                world of water, and I'm thrilled to be back where I belong.
              </p>
              <p>
                When I'm not writing, you'll find me in the kitchen, on the dance floor,
                or making mischief with my partner, my dogs, and my friends.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
