import EncourtnerForm from '../../components/specific/EncourtnerForm'

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Encourtner</h1>
      <p className="mt-2 text-zinc-600 text-center">
        Shorten your links in a single click.
      </p>

      <EncourtnerForm />
    </section>
  )
}
