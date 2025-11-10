<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestController;

Route::any('{slug}',function(){
    return view('welcome');
});

Route::get('/hello', [TestController::class,'ControllerMethod']);
