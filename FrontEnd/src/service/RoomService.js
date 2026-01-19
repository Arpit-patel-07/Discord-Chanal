import {httpClient} from "../Config/AxiosHelper";

export const createRoomApi = async (roomId)=>{

    const response = await httpClient.post(
        "/room/create",
        roomId,
        {
            headers:{
                "Content-Type":"text/plain"
            }
        }

    );
    return response.data;
}

export const joinRoomApi = async (roomId)=>{

    const response = await httpClient.post(
        "/room/join",
        roomId,
        {
            headers:{
                "Content-Type":"text/plain"
            }
        }
    )

    return response.data;
}