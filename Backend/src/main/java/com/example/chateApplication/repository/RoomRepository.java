package com.example.chateApplication.repository;

import com.example.chateApplication.entity.Room;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RoomRepository extends MongoRepository<Room,String> {

    // select * from room where roomId = ?
    Room findByRoomId(String roomId);

}

