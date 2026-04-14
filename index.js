const express = require("express"); 
const jwt = require("jsonwebtoken"); 
const {authmiddleware} = require("./middleware"); 

//global counter 
let USER_ID = 1; 
let ORGANIZATION_ID = 1;
let BOARD_ID = 1;  
let ISSUES_ID = 1; 

const users = [{
    id: 1, 
    username: "ojeswi", 
    password: "121212"
}];

const organizations = [{
    id:1, 
    title: "100xdevs", 
    description: "learning coding platform", 
    admin: 1, 
    members: [2]
}, {
    id:2, 
    title: "mohis org", 
    description: "experimenting", 
    admin: 1, 
    members: []
}]; 

const boards = [{
    id:1, 
    title: "100xschool website frontend", 
    organizationId: 1
}]; 

const issues = [{
    id: 1, 
    title: "add dark mode", 
    boardId: 1
}, {
    id: 2, 
    title: "allow admins to create more cources", 
    boardId: 1
}]; 
 
const app = express(); 
app.use(express.json()); 

//CREATE    
app.post("/signup", (req, res) => {
    const username = req.body.username;
    const password = req.body.password; 
    const userExist = users.find(u => u.username === username); 
    if(userExist){
        res.status(411).json({
            message: "user with this username already exists"
        })
        return; 
    }
    users.push({
        username, 
        password, 
        id: USER_ID++
    })

    res.json({
        message: "signup successful"
    })
})

app.post("/signin", (req, res) => {
    const username = req.body.username; 
    const password = req.body.password; 

    const userExist = users.find(u => u.username === username && u.password === password); 
    if(!userExist) {
        res.status(403).json({
            message: "incorrect credentials" 
        }) 
        return //fix this maybe 
    }

    const token = jwt.sign({
        userId: userExist.id
    }, "trellossupersecret121322132password"); 
    //creats a jwt for the user 

    res.json({
        token 
    })
    
})

//auth route needs middleware always 
app.post("/organization", authmiddleware, (req, res) => {
    const userId = req.userId; 
    organizations.push({
        id: ORGANIZATION_ID++, 
        title: req.body.title, 
        description: req.body.description, 
        admin: userId, 
        members: []
    })

    res.json({
        message: "org created", 
        id: ORGANIZATION_ID - 1
    })
})

app.post("/add-members-to-organization", authmiddleware, (req, res) => {
    const userId = req.userId; 
    const organizationId= req.body.organizationId; 
    const memberUserUsername = req.body.memberUserUsername; 

    const organization = organizations.find(org => org.id === organizationId); 

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "either this org doesnt exist or you are not the admin of this org"
        })
        return 
    } 

    const memberUser = users.find(u => u.username === memberUserUsername); 

    if(!memberUser){
        return res.status(411).json({
            message: "no user with this username exists in out db"
        })
    }

    // if(memberUser){
    //     res.status(411).json({
    //         message: "this member is already added"
    //     })
    // }

    organization.members.push(memberUser.id); 
    res.json({
        message: "new member added"
    })
})

// app.post("/board", (req, res) => {
    
// })

// app.post("/issues", (req, res) => {
    
// })

//READ
app.get("/organization", authmiddleware, (req, res) => {
    const userId = req.userId; 
    const organizationId = req.query.organizationId; 

    const organization = organizations.find(org => org.id === organizationId); 

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "either this org doesnt exist or you are not the admin of this org"
        })
        return 
    }

    res.json({
        organization: {
            ...organization, 
            members: organization.members.map(memberId => {
                const user = users.find(user => user.id === memberId); 
                return{
                    id: user.id, 
                    username: user.username
                }
            })
        }
    })
})

// app.get("/boards", (req, res) => {
    
// })

// app.get("/members", (req, res) => {
    
// })

// //UPDATE
// app.put("/issues", (req, res) => {

// })

//DELETE
app.delete("/members", authmiddleware, (req, res) => {
    const userId = req.userId; 
    const organizationId = req.body.organizationId; 
    const memberUserUsername = req.body.memberUserUsername; 

    const organization = organizations.find(org => org.id === organizationId); 

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "either this org doesnt exist or you are not the admin of this org"
        })
        return 
    } 

    const memberUser = users.find(u => u.username === memberUserUsername); 

    if(!memberUser){
        res.status(411).json({
            message: "no user with this username exists in out db"
        })
    }
    
    // if(memberUser){
    //     res.status(411).json({
    //         message: "this member is already added"
    //     })
    // }

    organization.members = organization.members.filter(id => id !== memberUser.id);  
    res.json({
        message: "member removed"
    })  
})

app.listen(3000); 