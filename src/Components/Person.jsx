import React, { Component } from "react";
import imgProfile from "./imgProfile.jpg";
export default class person extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Ben Hamida Mohamed Amine",
        bio: "Developper Full Stack JS.",

        imgSrc: imgProfile,
        profession: "Designer, Video Maker, Developer",
        age: 33,
        city: "Hammam-Lif",
      },
      tempsEcoule: 0,
    };
  }
  componentDidMount = () => {
    this.timer = setInterval(() => {
      this.setState({ tempsEcoule: this.state.tempsEcoule + 1 });
    }, 1000);
  };
  componentWillUnmount = () => {
    // netoyer aprés le démontage du composant
    clearInterval(this.timer);
  };
  render() {
    return (
      <div className="shows">
        <h2>{this.state.person.fullName}</h2>
        <p>{this.state.person.bio}</p>
        <p>{this.state.tempsEcoule} Seconds</p>
        <img
          style={{ width: "100px" }}
          src={this.state.person.imgSrc}
          alt="Profile"
        />
        <p>{this.state.person.profession}</p>
        <p>Age: {this.state.person.age}</p>
        <p>City: {this.state.person.city}</p>
      </div>
    );
  }
}
