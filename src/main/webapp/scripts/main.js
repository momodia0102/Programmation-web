/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */
function deleteBook(id, buttonRef){
    if(buttonRef !== null){
        $.ajax({
            url:"../prwebStep2.json",
            methode : "POST",
            data: {
                "bookID": id
            },
            success: function(theResult){
                var ref= buttonRef;
                while((ref!== null)&&(ref.tagName !== "TR")){
                    ref = ref.parentElement;
                }
                if(ref !== null){
                    ref.parentElement.removeChild(ref);
                }
            },
            error: function(theResult, theStatus, theError){
                console.log("Error: "+theStatus+"-"+theResult);
            }
        });
    }
}

