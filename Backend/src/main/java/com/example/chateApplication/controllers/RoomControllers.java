package com.example.chateApplication.controllers;

import com.example.chateApplication.entity.Message;
import com.example.chateApplication.entity.Room;
import com.example.chateApplication.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/room")
@CrossOrigin("http://localhost:5173")
public class RoomControllers {

    @Autowired
    private RoomService roomService;

    @PostMapping("/create")
    public ResponseEntity<Room> creteRoom(@RequestBody String roomId){
        Room room = roomService.createRoom(roomId);
        return new ResponseEntity<>(room, HttpStatus.OK);
    }

    @PostMapping("/join")
    public ResponseEntity<Room>join(@RequestBody String roomId){
        Room room = roomService.joinRoom(roomId);
        return new ResponseEntity<>(room,HttpStatus.OK);
    }

    @GetMapping("/get")
    public ResponseEntity<List<Message>> getAllMessages(@RequestBody String roomId){
        List<Message> messages = roomService.getallMessage(roomId);
        return new ResponseEntity<>(messages,HttpStatus.OK);
    }
}


