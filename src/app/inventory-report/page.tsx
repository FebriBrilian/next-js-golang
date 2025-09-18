import axios from 'axios'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { authGuard } from '@/app/lib/auth-guard'

type HistoryTransaction = {
  transaction_id: string
  transaction_date: string
}

type InventoryReport = {
  product_id: string
  product_name: string
  outlet_id: string
  outlet_name: string
  on_hand_quantity: number
  history_transaction: HistoryTransaction[] // nama sama persis dengan dari API
}

export default async function ReportPage() {
  const guard = await authGuard()

  if (!guard.success) {
    redirect('/')
  }

  const token = (await cookies()).get('token')?.value

  let data: InventoryReport[] = []

  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/inventories/report`,
      {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      }
    )

    if (Array.isArray(res.data)) {
      data = res.data
    }
  } catch (error) {
    console.error('Failed to fetch inventory report:', error)
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Inventory Report</h1>

      {data.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <div className="space-y-6">
          {data.map((item) => (
            <div
              key={item.product_id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <h2 className="text-lg font-semibold">{item.product_name}</h2>
              <p className="text-sm text-gray-600">
                Outlet: {item.outlet_name} — Stock: {item.on_hand_quantity}
              </p>

              <table className="w-full mt-3 border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-2 py-1 text-left">
                      Transaction ID
                    </th>
                    <th className="border border-gray-300 px-2 py-1 text-left">
                      Transaction Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {item.history_transaction.map((history, idx) => (
                    <tr key={idx}>
                      <td className="border border-gray-300 px-2 py-1">
                        {history.transaction_id}
                      </td>
                      <td className="border border-gray-300 px-2 py-1">
                        {history.transaction_date !==
                        '0001-01-01T00:00:00Z'
                          ? new Date(history.transaction_date).toLocaleString()
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
