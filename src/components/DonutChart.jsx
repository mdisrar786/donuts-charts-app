import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'


ChartJS.register(ArcElement, Tooltip, Legend)


const DonutChart = ({ onSelect }) => {
const data = {
labels: ['Active', 'Inactive'],
datasets: [{
data: [2, 2],
backgroundColor: ['#22c55e', '#ef4444'],
}]
}


const options = {
responsive: true,
maintainAspectRatio: false,
onClick: (_, elements) => {
if (elements.length > 0) {
const index = elements[0].index
onSelect(data.labels[index])
}
}
}


return (
<div className="w-56 h-56 mx-auto">
<Doughnut data={data} options={options} />
</div>
)
}


export default DonutChart