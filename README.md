# Ex.06 Design of a Standard Calculator
## Date: 31.11.26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
home.html

<html>
    <head>
        <title>Calculater</title>
        <link rel="stylesheet" href="css.css">
    </head>
    <body>
        <h1>Hari Haran R - 26018618</h1>
        <div class="Calculater">   
            <input type="text" id="display" disabled>
            <br><br><br>
            <button onclick="remove()">C</button>
            <button onclick="show('/')">/</button>
            <br>
            <button onclick="show('1')">1</button>
            <button onclick="show('2')">2</button>
            <button onclick="show('3')">3</button>
            <button onclick="show('*')">*</button><br>
            <button onclick="show('4')">4</button>
            <button onclick="show('5')">5</button>
            <button onclick="show('6')">6</button>
            <button onclick="show('-')">-</button><br>
            <button onclick="show('7')">7</button>
            <button onclick="show('8')">8</button>
            <button onclick="show('9')">9</button>
            <button onclick="show('+')">+</button><br>
            <button onclick="show('0')">0</button>
            <button onclick="show('.')">.</button>
            <button onclick="equalto()">=</button>

        </div>
                <script src="script.js"></script>

    </body>
</html>

css.css

.calculater
{
    border: 2px solid black;
    width: 11.3%;
    padding: 8px;
    background: #110d0d;
}
button
{
    border: 3px solid black;
    margin: 5px
}


script.js

function equalto()
{
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}
function show(a)
{
    document.getElementById('display').value+=a;
}

function remove()
{
    document.getElementById('display').value="";
}

```
## OUTPUT:
<img width="1917" height="1078" alt="image" src="https://github.com/user-attachments/assets/b21d1c62-b599-47df-9c33-620dc143fff7" />

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
