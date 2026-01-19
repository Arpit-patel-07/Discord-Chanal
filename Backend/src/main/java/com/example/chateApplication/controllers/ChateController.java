package com.example.chateApplication.controllers;

import com.example.chateApplication.entity.Message;
import com.example.chateApplication.entity.Room;
import com.example.chateApplication.payload.MessageRequest;
import com.example.chateApplication.repository.RoomRepository;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/chate")
@CrossOrigin("http://localhost:5173")
public class ChateController {

    private RoomRepository roomRepository;

    public ChateController(RoomRepository roomRepository){
        this.roomRepository = roomRepository;
    }

    @MessageMapping("/sendMessage/{roomId}")
    @SendTo("/topic/room/{roomId}")
    public Message sendMessage(@DestinationVariable String roomId, @RequestBody MessageRequest messageRequest) {
        Room room = roomRepository.findByRoomId(messageRequest.getRoomId());

        Message message = new Message();
        message.setContent(messageRequest.getContent());
        message.setSender(messageRequest.getSender());

        if(room != null){
            room.getMessages().add(message);
            roomRepository.save(room);
        }else{
            throw  new RuntimeException("Room Not Exits");
        }

        return message;
    }
}
