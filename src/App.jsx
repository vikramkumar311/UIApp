import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav class="bg-white shadow-md p-4">
        <div class="flex flex-col md:flex-row md:space-x-6 items-center justify-center">
          <a href="#" class="text-gray-700 font-medium hover:text-blue-600">Home</a>
          <a href="#" class="text-gray-700 font-medium hover:text-blue-600">About</a>
          <a href="#" class="text-gray-700 font-medium hover:text-blue-600">Contact</a>
        </div>
      </nav>

      <button class="rounded-lg bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-4 py-2 text-gray-800 font-medium transition-colors duration-200">
        Click Me
      </button>

      <div class="rounded-xl shadow-lg overflow-hidden w-64 border px-4 py-2 ">
        <img class="hover:scale-105" src="/images/image.png" alt="No image" />
      </div>

      <h2 class="text-xl md:text-3xl lg:text-5xl font-bold">
        Responsive gradient Heading
      </h2>

      <ul class="list-disc list-inside pl-5">
        <li class="hover:text-blue-600 cursor-pointer">First</li>
        <li class="hover:text-blue-600 cursor-pointer">Second</li>
        <li class="hover:text-blue-600 cursor-pointer">Third</li>
      </ul>

      <div class="max-w-sm rounded-xl shadow-lg bg-white overflow-hidden px-4 py-2">
        <img
          src="/images/image.png"
          alt="Card Image"
        />
        <div class="p-5">
          <h3 class="text-xl font-bold text-gray-800 mb-2">Card Title</h3>
          <p class="text-gray-600 mb-4">
            This is a short description inside the card. It gives a quick summary of the content.
          </p>
          <button class="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 active:bg-blue-800 transition-colors">
            Learn More
          </button>
        </div>
      </div>



      <div class="overflow-x-auto">
        <table class="min-w-full border border-gray-300 text-left">
          <thead class="bg-gray-100">
            <tr>
              <th class="px-4 py-2 border-b border-gray-300">Column 1</th>
              <th class="px-4 py-2 border-b border-gray-300">Column 2</th>
              <th class="px-4 py-2 border-b border-gray-300">Column 3</th>
            </tr>
          </thead>
          <tbody>
            <tr class="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
              <td class="px-4 py-2 border-b border-gray-300">Row 1, Col 1</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 1, Col 2</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 1, Col 3</td>
            </tr>
            <tr class="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
              <td class="px-4 py-2 border-b border-gray-300">Row 2, Col 1</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 2, Col 2</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 2, Col 3</td>
            </tr>
            <tr class="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
              <td class="px-4 py-2 border-b border-gray-300">Row 3, Col 1</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 3, Col 2</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 3, Col 3</td>
            </tr>
            <tr class="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
              <td class="px-4 py-2 border-b border-gray-300">Row 4, Col 1</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 4, Col 2</td>
              <td class="px-4 py-2 border-b border-gray-300">Row 4, Col 3</td>
            </tr>
          </tbody>
        </table>



        <form class="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-4">

          <div>
            <label for="name" class="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              class="w-full rounded-lg border border-gray-300 px-4 py-2 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>


          <div>
            <label for="email" class="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              class="w-full rounded-lg border border-gray-300 px-4 py-2 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label for="password" class="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              class="w-full rounded-lg border border-gray-300 px-4 py-2 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>


          <button
            type="submit"
            class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg 
           hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            Submit
          </button>
        </form>

      </div>


      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">

  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 1</h3>
    <p class="text-gray-600 mb-4">This is a description for card 1.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>


  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 2</h3>
    <p class="text-gray-600 mb-4">This is a description for card 2.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>


  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 3</h3>
    <p class="text-gray-600 mb-4">This is a description for card 3.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>


  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 4</h3>
    <p class="text-gray-600 mb-4">This is a description for card 4.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>


  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 5</h3>
    <p class="text-gray-600 mb-4">This is a description for card 5.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>


  <div class="bg-white shadow-lg rounded-xl p-4">
    <h3 class="text-lg font-bold text-gray-800 mb-2">Card 6</h3>
    <p class="text-gray-600 mb-4">This is a description for card 6.</p>
    <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors">
      Action
    </button>
  </div>
</div>

    </>
  )
}

export default App
