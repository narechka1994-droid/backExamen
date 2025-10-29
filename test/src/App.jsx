import { Suspense } from "react";
import Profile from "./profile";
import { createPortal } from 'react-dom'
export default function App() {
  return (
    <>
      <h1>OK</h1>
      {
        createPortal(<h1>OKOIKOKOK</h1>, document.getElementById("root2"))
      }
    </>
  )
}