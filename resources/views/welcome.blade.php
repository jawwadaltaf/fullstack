<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>Full Stack Blog</title>

        <script src=""></script>

        @vite(['resources/css/app.css','resources/js/app.js'])
        <script>window.Laravel = {csrfToken: '{{ csrf_token() }}'}</script>
    </head>
    <body>
       
       <div id="app">
            <div v-if="">

            </div>
          <mainapp></mainapp>
        </div>
   
    </body>
</html>
