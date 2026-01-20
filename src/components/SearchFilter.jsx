const SearchFilter = ({ value, onChange }) => (
<input
className="border p-2 rounded w-full"
placeholder="Search by name"
value={value}
onChange={(e) => onChange(e.target.value)}
/>
)


export default SearchFilter