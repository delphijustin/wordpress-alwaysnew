/****************************************
 * delphijustin WordPress no cache tool *
 *                                      *
 * https://delphijustin.biz             *
 ****************************************
 */

var rand=0;
const hyperLinks=document.getElementsByTagName("a");
for(var i=0;i<hyperLinks.length;i++)
    if(hyperLinks[i].href.toLowerCase().indexOf("javascript:")!=0)
    {
       rand=i+Math.random();
     if(hyperLinks[i].href.indexOf("?")==-1){
         hyperLinks[i].href+="?randomID="+rand;
     }else{
         hyperLinks[i].href+="&randomID="+rand;
     }
    }
