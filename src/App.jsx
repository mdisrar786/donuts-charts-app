import DonutChart from './components/DonutChart'
import DataTable from './components/DataTable'
import SearchFilter from './components/SearchFilter'
import { tableData } from './data/tableData'
import { usePersistedState } from './hooks/usePersistedState'


const App = () => {
const [status, setStatus] = usePersistedState('status', '')
const [search, setSearch] = usePersistedState('search', '')


const filteredData = tableData.filter(item => {
const statusMatch = status ? item.status === status : true
const searchMatch = item.name.toLowerCase().includes(search.toLowerCase())
return statusMatch && searchMatch
})


return (
<div className="p-6 max-w-4xl mx-auto">
<h1 className="text-2xl font-bold mb-4">Dashboard</h1>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<DonutChart onSelect={setStatus} />
<SearchFilter value={search} onChange={setSearch} />
</div>


<DataTable data={filteredData} className='gap-6' />
</div>
)
}


export default App