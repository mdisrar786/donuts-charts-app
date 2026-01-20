const DataTable = ({ data }) => (
<table className="w-full border mt-5">
<thead className="bg-gray-100">
<tr>
<th className="border p-3">ID</th>
<th className="border p-3">Name</th>
<th className="border p-3">Department</th>
<th className="border p-3">Email</th>
<th className="border p-3">Status</th>
</tr>
</thead>
<tbody>
{data.map(item => (
<tr key={item.id}>
<td className="border p-3">{item.id}</td>
<td className="border p-3">{item.name}</td>
<td className="border p-3">{item.department}</td>
<td className="border p-3">{item.email}</td>
<td className="border p-3"><button>{item.status}</button></td>
</tr>
))}
</tbody>
</table>
)


export default DataTable