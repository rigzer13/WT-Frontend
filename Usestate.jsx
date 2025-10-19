import React from 'react';

function Counter() {
  const [init, update] = React.useState(0);

  return (
    <div>
      <h1>Count: {init}</h1>
      <button onClick={()=>update(init+1)}>
        Press to increment
      </button>
    </div>
  );
}

export default Counter;
