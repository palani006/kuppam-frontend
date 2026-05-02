export default function StudentCard({ name, age, email, city = "Unknown" }) {
  return (
    <div className="sma-student-card">
      <div className="sma-student-card-student"></div>
      <div className="sma-student-card-student-body">
        <p className="sma-student-card-stydent-name">name:{name}</p>
        <p className="sma-student-card-student-detail">email:{email}</p>
        <div className="sma-student-card-student-footer">
          <p className="sma-student-card-student-detail">Age :{age}</p>
          <p className="sma-student-card-student-tag">city:{city}</p>
        </div>
      </div>
    </div>
  );
}
