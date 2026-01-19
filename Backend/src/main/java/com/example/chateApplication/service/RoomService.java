package com.example.chateApplication.service;

import com.example.chateApplication.entity.Message;
import com.example.chateApplication.entity.Room;
import com.example.chateApplication.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.config.ConfigDataResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    public Room createRoom(String roomId) {

        Room existRoom = roomRepository.findByRoomId(roomId);
        if (existRoom != null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Room Already Exist!");
        }

        // creating a new Room
        Room room = new Room();
        room.setRoomId(roomId);
        return roomRepository.save(room);
    }

    public Room joinRoom(String roomId){

        Room existRoom = roomRepository.findByRoomId(roomId);
        if(existRoom == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Room not Exist for this roomId");

        // joining a room
        existRoom.setRoomId(roomId);
        roomRepository.save(existRoom);
        return existRoom;
    }

    public List<Message> getallMessage(String roomId){

        Room room = roomRepository.findByRoomId(roomId);
        if(room == null) throw new RuntimeException("Room is Not Exist");

        // get All messages of room
        return room.getMessages();
    }
}
