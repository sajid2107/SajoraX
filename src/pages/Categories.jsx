import { GiCoconuts } from "react-icons/gi";
import { TiThSmallOutline } from "react-icons/ti";
import { GiFruitTree } from "react-icons/gi";
import { GiPlantSeed } from "react-icons/gi";




 const Categories =[
    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-green-600" />
,

    },
    {
        id:2,
        name:"breakfast",
        icon:<GiFruitTree  className="w-[60px] h-[60px] text-green-600"/>,

    },
    {
        id:3,
        name:"soups",
        icon:<GiCoconuts className="w-[60px] h-[60px] text-green-600"  />,

    },
    {
        id:4,
        name:"pizza",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id:5,
        name:"pasta",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id:6,
        name:"main_course",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600"  />,

    },
    {
        id:7,
        name:"burger",
        icon:<GiPlantSeed  className="w-[60px] h-[60px] text-green-600" />,

    },
]
export default Categories