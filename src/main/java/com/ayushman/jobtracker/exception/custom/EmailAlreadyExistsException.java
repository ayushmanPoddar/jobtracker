package com.ayushman.jobtracker.exception.custom;

public class EmailAlreadyExistsException extends RuntimeException{

    public EmailAlreadyExistsException(String message){
        super(message); //Hey RuntimeException, here’s the error message. You store it.”
    }
}
