interface CohortMember {
    name: "Abdinasir";
    location: "dadaab";
    goals:[
"i want to be a fullstack software engineer"
"i am personate in teh"

    ] ;
    githubUrl?:"https://github.com/osnanaso67-lgtm" ;
};
const myProfile: CohortMember = {
    name: "Your Full Name",
    location: "Dadaab, Kenya",
    goals: [
        "Become a full-stack software engineer",
        "Master JavaScript and TypeScript",
        "Build real-world applications",
        "Learn database management"
    ],
    githubUrl: "https://github.com/osnanaso67-lgtm"
};
function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
};
console.log(introduce(myProfile));