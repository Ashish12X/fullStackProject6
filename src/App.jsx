import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  let [datas, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((rej) => console.log(rej));
  }, [datas]);
  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100">
      <ul className="bg-white shadow-xl rounded-2xl p-6 w-80 space-y-3">
        {datas &&
          datas.map((e, id) => (
            <li
              key={id}
              className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-100 hover:scale-105 transition-all duration-200 cursor-pointer font-medium text-gray-700"
            >
              {e.name}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
