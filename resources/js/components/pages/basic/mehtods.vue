<template>
    <div>
        <h1>the nubmer  is {{views}}</h1>
        <button @click="updateCounter(1)">Increase</button>
        <button @click="updateCounter(-1)">Decrease</button>
        <br>
        <br>
        <br>
        <div v-for="(blog,i) in blogs" :key="i" v-if="blogs.length">
            <h1>{{blog.title}}</h1>
            <p>{{blog.post}}</p>           
        </div>
        <br>
        <br>
        <br>

        <div>
            <h1 v-if="showItem">Show this item if "showItem" is true</h1>
            <h1 v-else>Show this item if "showItem" is false</h1>
        </div>

        <button @click="showItem=!showItem">Show Item</button>
    </div>
</template>

<script>
export default {
    data(){
        return {
            views :0,
            blogs : [],
            showItem : false
        }
    },
    methods: {
        updateCounter(nubmer){
            this.views +=nubmer
        }
    },
    created(){
        //calling from server
        this.views = 100

        // calling blog post from server
        
        let posts = [
            {title: 'this is blog title 1', post : 'this is blog post 1', id : 1},
            {title: 'this is blog title 2', post : 'this is blog post 2', id : 2},
            {title: 'this is blog title 3', post : 'this is blog post 3', id : 3},
            {title: 'this is blog title 4', post : 'this is blog post 4', id : 4},
        ]
        this.blogs = posts
    }
}
</script>

<!-- <style scoped>
h1 {
  color: blue;
  font-size: 2em;
}
</style> -->