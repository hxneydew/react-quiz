import AnswerOption from "./AnswerOption";

function AnswerList({ list, onChange, selected }) {
  return (
    <div>
      {list.map((ans) => (
        <AnswerOption
          answer={ans}
          onChange={onChange}
          selected={selected}
        ></AnswerOption>
      ))}
    </div>
  );
}

export default AnswerList;
