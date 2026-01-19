package com.example.chateApplication.entity;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@NoArgsConstructor
@Setter
@Getter
public class Message {

    private String sender;
    private String content;
    private LocalDate timeStamp;
}
