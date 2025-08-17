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
        name:"Nuts",
        icon:<GiFruitTree  className="w-[60px] h-[60px] text-green-600"/>,

    },
    {
        id:3,
        name:"Dried Fruits",
        icon:<GiCoconuts className="w-[60px] h-[60px] text-green-600"  />,

    },
    {
        id:4,
        name:"Seeds",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id:5,
        name:"Raisins & Dates",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id:6,
        name:"Exotic Fruits",
        icon:<GiPlantSeed className="w-[60px] h-[60px] text-green-600"  />,

    },
    {
        id:7,
        name:"Combo Packs",
        icon:<GiPlantSeed  className="w-[60px] h-[60px] text-green-600" />,

    },
]
export default Categories