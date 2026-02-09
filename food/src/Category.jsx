import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { SiJusteat } from "react-icons/si";
import { TbBubbleTea } from "react-icons/tb";
import { SiGitea } from "react-icons/si";
 const Categories = [
    {
        id:1,
        name:'All',
        Image:<TiThSmall className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:2,
        name:'breakfast',
        Image:<MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id:3,
        name:'soups',
        Image:<LuSoup className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id:4,
        name:'pizza',
        Image:<GiFullPizza className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:5,
        name:'burger',
        Image:<GiHamburger className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:6,
        name:'pasta',
        Image:<SiJusteat className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:7,
        name:'main_course',
        Image:<TbBubbleTea className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:8,
        name:'coffe',
        Image:<SiGitea className="w-[60px] h-[60px] text-green-500"/>
    },
]
export default Categories