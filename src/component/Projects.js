const Projects =()=>{
    const projectList =[
        {title: "StopWatch",desc: "Work smoothly on mobile, tablet, and desktop layouts."},
        {title: "TaskList", desc: "Newly added tasks appear instantly using React state updates."}
    ];
    return(
        <section>
            <h2>Projects</h2>
            {projectList.map((Project,i)=>(
                <div key={i}className="card">
                    <h3>{Project.title}</h3>
                    <p>{Project.desc}</p>

                </div>
            ))}
            
        </section>
    );
};
export default Projects;