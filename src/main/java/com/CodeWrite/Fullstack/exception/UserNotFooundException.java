package com.CodeWrite.Fullstack.exception;

public class UserNotFooundException  extends RuntimeException{

    public UserNotFooundException(Long id){
        super("could not find id" +id);
    }
}
