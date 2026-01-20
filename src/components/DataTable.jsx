const DataTable = ({ data }) => (
<table className="w-full border mt-4">
<thead className="bg-gray-100">
<tr>
<th className="border p-2">ID</th>
<th className="border p-2">Name</th>
<th className="border p-2">Status</th>
</tr>
</thead>
<tbody>
{data.map(item => (
<tr key={item.id}>
<td className="border p-2">{item.id}</td>
<td className="border p-2">{item.name}</td>
<td className="border p-2">{item.status}</td>
</tr>
))}
</tbody>
</table>
)


export default DataTable