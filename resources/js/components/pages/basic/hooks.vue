<template>
    <div>
        <h1 ref="myref">Hooks tutorial</h1>
        <h1>My name is: {{name}}</h1>
    </div>
</template>

<script>
export default {
    data(){
        return {
            name: 'Jawad Altaf'
        }
    },
    beforeCreate(){
        console.log('before create even data property is not available')
    },
    created(){
        //call mostly initial data from it .....
        console.log('created on data property available but html is not redered yet')
    },
    mounted(){
        console.log('mounted is executed when all the html is rendered')
        console.log(this.$refs.myref)
    },
}
</script>