// program to compute an ATM_Machine

let db_username =  'Promise Akachukwu Izim';
let Acc_num = '7031159256';
let db_pin = '1234';
let balance = '50,000';

alert('Please insert your card');

function menu() {
} {
    let username = prompt("Enter your username")
    let pin = prompt("Enter pin. ")
    if(username == db_username && pin == db_pin){
        alert('welcome ' + username + ', You are now logged in');
    }else{
        alert('login failed, please check your details and try again later');
        alert('username:' + db_username + '\npin: ' + db_pin);
    }        
    let options = prompt("select from the options below:  \n1. Withdraw \n 2. Deposit \n 3. Transfer \n 4. Check balance\n"); 
    if (options != '1' && options != '2' && options != '3' && options != '4'){
        alert("Invalid input. Please enter specified values.");
        menu();
    }
    if (options = 1){
        withdraw()
    }
    if (options = 2){
        deposit()
    }
    if (options = 3){
        transfer()
    }
    if (options = 4){
        check_balance();
    }
}
    function withdraw(){
        let amount = prompt("Input amount.")
        let pin = prompt("Enter pin. ") 
        if(pin == db_pin && amount == balance){
            alert( + username + 'You have successfully withdrawn 50,000');
        }else{
            alert('Request denied');
            alert('username: ' + db_username + '\npin: ' + db_pin);
            menu();
        }        
    }
    function deposit() {
        let amount = prompt("Input amount.")
        let pin = prompt("Enter pin. ")
        if(pin == db_pin && amount == balance){
            alert('You have successfully deposited 50,000 to' + username);
        }else{
            alert('Request denied');
            alert('username: ' + db_username + '\npin: ' + db_pin);
            menu();
        }        
    }   
    function transfer(){
        let amount = prompt("Input amount.")       
        let pin = prompt("Enter pin. ")
        if(pin == db_pin && amount == balance){
            alert('You have successfully sent 50,000 to' + username  );
        }else{
            alert('Transaction failed');
            alert('username:' + db_username + '\npin: ' + db_pin);
            menu();
        }        
    }    
    function check_balance(){
        let pin = prompt("Enter pin. ")
        if(pin == db_pin){
            alert('Dear' + username + ', your account balance is N100,000');
        }else{
            alert('Access denied');
            alert('username: ' + db_username + '\npin: ' + db_pin);
            menu();
        }
}