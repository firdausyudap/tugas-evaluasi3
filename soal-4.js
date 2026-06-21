//function sistem() {
    //var user = "Ari"; // Moved the declaration above the console log
    //console.log(user); // This will now print "Ari"

    //let score; // Declare score variable, but do not assign yet
   // if (true) {
        //score = 90; // Assign value to score within the block
    //}

    //function tampil() {
       // console.log(score); // This will now print 90
    //}

    //tampil();
//}

//sistem();

// yang sudah di upded //

function sistem() {
    // Declare variables within the appropriate scope
    const user = "Ari";
    console.log(user);

    function tampil(score) {
        console.log(score);
    }

    let score = 90; // Declare and assign score
    if (true) {
        tampil(score); // Pass score when calling tampil
    }
}

sistem();
// hasil nomer 4 //
//Ari
//90