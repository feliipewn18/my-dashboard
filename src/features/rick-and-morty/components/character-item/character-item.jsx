import { Mars, ShieldQuestionMark, Venus } from "lucide-react";
import { DisplayGender } from "../../utils/display-render";
import { DisplayStatus } from "../../utils/display-status";
import { useNavigate } from "react-router";

export const CharacterItem = ({ character, withNavigation = true }) => {
 
const { id, name, status, species, gender, origin, location, image } = character;

const navigate = useNavigate();

const handleNavigate = () => {

  if (!withNavigation) return;

    navigate(`character/${id}`);
}

  return (
    <div className={`min-h-90 w-75 bg-black/85 text-white rounded-lg p-6 flex flex-col gap-6 ${withNavigation && "cursor-pointer"}`} onClick={handleNavigate}>
        <img src={image} alt={name} className="w-full h-44 rounded-lg"/>
        <h2 className="font-bold opacity-50 text-2xl">{name}</h2>

        <div className="grid grid-cols-2 gap-2">

          <div className="flex text-white  gap-2">

            <p>Gender:</p>
            <DisplayGender gender={gender}/>

          </div>

          <div className="flex text-white  gap-2">

            <p>Status:</p>
            <DisplayStatus status={status}/>

          </div>

          <div className="flex gap-2 col-span-2 items-center">

            <p>Species:</p>
            <p className="opacity-80" >{species || "--"}</p>
        
          </div>

          <div className="flex gap-2 col-span-2 text-white  items-center">

            <p>Origin:</p>
            <p className="opacity-80" >{origin.name}</p>
        
          </div>

          <div className="flex gap-2 col-span-2 text-white items-center">

            <p>Location:</p>
            <p className="opacity-80" >{location.name}</p>
        
          </div>

        </div>
    </div>
  )};