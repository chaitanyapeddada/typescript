// do known before val 
// union 
// any 
// unknown
function process(val: unknown) {
    if(typeof val === 'object' && !! val && 'log' in val && typeof val.log === 'function') {
    val.log();
    }
}

// any allow anything  val: any =  val.log() - will work run time error face in case log() not there
//unknown might not avalible val: unknown = need to write conditions then only will access log()