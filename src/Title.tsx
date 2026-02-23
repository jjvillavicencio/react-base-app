function Title() {
  const name = "John";
  if (name) {
    return <h1 className="text-3xl font-bold underline">Hola {name}</h1>;
  }
  return <h1>Hola Mundo</h1>;
}

export default Title;
