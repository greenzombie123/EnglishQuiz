export const getTeacherId = async (client, teacherName) => {
    const teacherIdQuery = "SELECT id FROM teachers WHERE username = $1";
    const { rows } = await client.query(teacherIdQuery, [
        teacherName,
    ]);
    return rows[0]?.id;
};
export const createLessonRow = async (client, { lessonName, teacherId, groupName }) => {
    const { rows } = await client.query(`INSERT INTO lessons (name, teacherid, groupname) VALUES('${lessonName}', '${teacherId}', '${groupName}') RETURNING id`);
    return rows[0]?.id;
};
// Check to see if a lesson already exists
export const hasLessonId = async (lessonId, client) => {
    const { rows } = await client.query(`SELECT FROM lessons WHERE id=$1`, [
        lessonId,
    ]);
    return rows.length ? true : false;
};
export const updateLessonRow = async (lessonId, client, name, groupName) => {
    await client.query(`
  UPDATE lessons 
  SET name=$1,
      groupname=$2
  WHERE id=$3
  `, [name, groupName, lessonId]);
};
export const updateQuestionSlides = async (questionSlides, lessonId, client) => {
    questionSlides.forEach(async (questionSlide) => {
        const { question, correctanswer, wronganswer1, wronganswer2, wronganswer3, slideorder, soundurl } = questionSlide;
        await client.query(`
        MERGE questionslides AS TARGET
          USING lessons_questionslides AS SOURCE

          ON(TARGET.id = SOURCE.questionslideid)
          WHEN MATCHED 
            AND SOURCE.lessonid = $1
          THEN UPDATE 
            SET question=$2,
                correctanswer=$3,
                wronganswer1=$4,
                wronganswer2=$5,
                wronganswer3=$6,
                slideorder=$7,
                soundurl=$8
      `);
    });
};
//# sourceMappingURL=utilities.js.map