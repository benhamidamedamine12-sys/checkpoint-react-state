import "./App.css";
import { Component } from "react";
import Person from "./Components/Person";
export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
    };
  }
  toggle = () => {
    this.setState({ show: !this.state.show });
  };
  render() {
    return (
      <div className="App">
        <h1 style={{ color: this.state.show ? "orange" : "black" }}>
          Checkpoint State
        </h1>
        <button onClick={this.toggle}>
          {this.state.show ? "Hide" : "Show"}
        </button>
        {this.state.show && <Person />}
      </div>
    );
  }
}
