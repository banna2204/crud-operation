import express from "express";
import fs from "fs";
// import fs from "fs/promises";
import cors from "cors";

const app = express();
const PORT = 3000;
const FILE_PATH = "./data.json";

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
  res.send('hello');
})

// const readData = () => {
//   try {
//     const data = fs.readFileSync(FILE_PATH, "utf-8");

//     if (!data) {
//       return { users: [] };
//     }

//     return JSON.parse(data);
//   } catch (error) {
//     return { users: [] };
//   }
// };
// const writeData = (data) => {
//   fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
// };


const readData = (callback) => {
  fs.readFile(FILE_PATH, "utf-8", (err, data) => {
    if (err || !data) {
      callback({ users: [] });
    } else {
      callback(JSON.parse(data));
    }
  });
};

const writeData = (data, callback) => {
  fs.writeFile(FILE_PATH,JSON.stringify(data, null, 2),(err) => {
      if (err) {
        console.log(err);
      }
      callback();
    }
  );
};


app.post("/users", (req, res) => {
  readData((data) => {
    const newUser = {
      id: Date.now(),
      name: req.body.name,
      email: req.body.email,
    };

    data.users.push(newUser);

    writeData(data, () => {
      res.json({ message: "User added", user: newUser });
    });
  });
});

app.get("/users", (req, res) => {
  readData((data) => {
    res.json(data.users);
  });
});

app.put("/users/:id", (req, res) => {
  readData((data) => {
    const userId = Number(req.params.id);
    const index = data.users.findIndex(u => u.id === userId);

    if (index === -1) {
      return res.status(404).json({ message: "User not found" });
    }

    data.users[index].name = req.body.name;
    data.users[index].email = req.body.email;

    writeData(data, () => {
      res.json({ message: "User updated" });
    });
  });
});

app.delete("/users/:id", (req, res) => {
  readData((data) => {
    const userId = Number(req.params.id);

    data.users = data.users.filter(u => u.id !== userId);

    writeData(data, () => {
      res.json({ message: "User deleted" });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});