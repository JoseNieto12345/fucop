/** Highlighted client testimonial section. */
export function TestimonialSection() {
  return (
    <section id="nosotros" className="testimonial">
      <div className="section-container testimonial__inner">
        <blockquote className="testimonial__quote">
          “FUCOP automatizó tareas que nos tomaban horas cada semana y lanzó nuestra
          tienda online en tiempo récord.”
        </blockquote>

        <div className="testimonial__author">
          <div className="testimonial__avatar" aria-hidden="true">
            MR
          </div>
          <div className="testimonial__author-meta">
            <p className="testimonial__author-name">María Rodríguez</p>
            <p className="testimonial__author-role">
              Directora de Operaciones, Vertex
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
