import axios from "axios";

export const getSongs = async () =>{
    const data = await axios.get("/songs.json");
    
    return data;
}