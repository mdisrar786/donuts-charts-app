const DataTable = ({ data }) => (
<table className="w-full border mt-5">
<thead className="bg-gray-100">
<tr>
<th className="border p-2">ID</th>
<th className="border p-2">Name</th>
<th className="border p-2">Department</th>
<th className="border p-2">Email</th>
<th className="border p-2">Status</th>
</tr>
</thead>
<tbody>
{data.map(item => (
<tr key={item.id}>
<td className="border p-2">{item.id}</td>
<td className="border p-2">{item.name}</td>
<td className="border p-2">{item.department}</td>
<td className="border p-2">{item.email}</td>
<td className="border p-2"><button>{item.status}</button></td>
</tr>
))}
</tbody>
</table>
)


export default DataTable