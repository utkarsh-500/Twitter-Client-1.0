import Image from "next/image";
import { BiMessageSquareCheck } from "react-icons/bi";
import { AiOutlineRetweet } from "react-icons/ai";
import { BiHeart } from "react-icons/bi";
import { BsUpload } from "react-icons/bs";
import { Tweet } from "@/gql/graphql";
interface FeedCardProps{
    data:Tweet
}

const FeedCard:React.FC<FeedCardProps>=(props)=>{
    const{data}=props;
    return (
        <div className="border border-l-0 border-r-0  border-blue-600 p-4 hover:bg-amber-700 transition-all">
            <div className="grid grid-cols-12 gap-3">
                <div className="col-span-1 ">
                    { data.author?.profileimageURL && <Image src={data.author?.profileimageURL} alt="user-image" height={30} width={30}/>}
                </div>
                <div className="col-span-11">
                    <h5>{data.author?.firstName}</h5>
                    <h5>{data.author?.lastName}</h5>

                    <p>{data.content}</p>
                    <div className="flex justify-between mt-5 text-xl items-center p-2">
                        <div><BiMessageSquareCheck />
</div>
<div><AiOutlineRetweet />
</div>
<div><BiHeart />
</div>
<div><BsUpload />
</div>
                    </div>
                </div>

            </div>
            </div>
    )
           
};
export default FeedCard;