import { useState } from 'react'
import { RegistrarUsuarioView } from './page/PaginaRegistro'

function App() {
  const [createdAccounts, setCreatedAccounts] = useState([])

  const handleCreateAccount = (account) => {
    setCreatedAccounts((accounts) => [...accounts, account])
  }

  return (
    <main className="min-h-screen">
      <RegistrarUsuarioView
        createdAccounts={createdAccounts}
        onCreateAccount={handleCreateAccount}
      />
    </main>
  )
}

export default App
