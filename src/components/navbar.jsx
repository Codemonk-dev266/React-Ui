export default function Navbar() {
  return (
    <section className="flex flex-row px-10 py-6 justify-between font-sans items-center">
      <div className="flex flex-row gap-8">
        <h1 className="text-green-700">Clause</h1>

        <ul className="flex flex-row gap-6 text-sm font-medium text-gray-600">
          <li><a href="#">Solutions</a></li>
          <li><a href="#">Customers</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>
      </div>

      <div className="space-x-5">
        <button className="text-green-700 bg-white rounded-md px-4 py-2 text-sm font-medium">Log in</button>
        <button className="text-white bg-[#0A4D3C] px-5 py-2 text-sm font-medium rounded-md">Sign in</button>
      </div>
    </section>
  );
}
